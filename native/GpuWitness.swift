import Foundation
import Metal

enum WitnessError: Error, CustomStringConvertible {
    case usage
    case metalUnavailable
    case compilation(String)
    case noWitness

    var description: String {
        switch self {
        case .usage: return "usage: gpu-witness search <exclusive-bound> <square-target>"
        case .metalUnavailable: return "Metal is unavailable on this machine"
        case .compilation(let message): return "Metal compilation failed: \(message)"
        case .noWitness: return "no witness found"
        }
    }
}

private let shader = #"""
#include <metal_stdlib>
using namespace metal;

kernel void find_square(
    constant uint &bound [[buffer(0)]],
    constant ulong &target [[buffer(1)]],
    device atomic_uint &answer [[buffer(2)]],
    uint i [[thread_position_in_grid]]) {
  if (i >= bound) return;
  ulong value = ulong(i) * ulong(i);
  if (value == target) {
    atomic_fetch_min_explicit(&answer, i, memory_order_relaxed);
  }
}
"""#

private func search(bound: UInt32, target: UInt64) throws -> UInt32 {
    guard let device = MTLCreateSystemDefaultDevice(),
          let queue = device.makeCommandQueue() else {
        throw WitnessError.metalUnavailable
    }
    let library: MTLLibrary
    do {
        library = try device.makeLibrary(source: shader, options: nil)
    } catch {
        throw WitnessError.compilation(error.localizedDescription)
    }
    guard let function = library.makeFunction(name: "find_square") else {
        throw WitnessError.compilation("missing find_square kernel")
    }
    let pipeline = try device.makeComputePipelineState(function: function)
    var mutableBound = bound
    var mutableTarget = target
    var answer = UInt32.max
    guard let boundBuffer = device.makeBuffer(bytes: &mutableBound, length: 4),
          let targetBuffer = device.makeBuffer(bytes: &mutableTarget, length: 8),
          let answerBuffer = device.makeBuffer(bytes: &answer, length: 4) else {
        throw WitnessError.metalUnavailable
    }
    guard let commandBuffer = queue.makeCommandBuffer(),
          let encoder = commandBuffer.makeComputeCommandEncoder() else {
        throw WitnessError.metalUnavailable
    }
    encoder.setComputePipelineState(pipeline)
    encoder.setBuffer(boundBuffer, offset: 0, index: 0)
    encoder.setBuffer(targetBuffer, offset: 0, index: 1)
    encoder.setBuffer(answerBuffer, offset: 0, index: 2)
    let width = min(pipeline.maxTotalThreadsPerThreadgroup, 256)
    encoder.dispatchThreads(
        MTLSize(width: Int(bound), height: 1, depth: 1),
        threadsPerThreadgroup: MTLSize(width: width, height: 1, depth: 1))
    encoder.endEncoding()
    commandBuffer.commit()
    commandBuffer.waitUntilCompleted()
    let result = answerBuffer.contents().load(as: UInt32.self)
    guard result != UInt32.max else { throw WitnessError.noWitness }
    return result
}

do {
    let args = CommandLine.arguments
    guard args.count == 4, args[1] == "search",
          let bound = UInt32(args[2]), let target = UInt64(args[3]) else {
        throw WitnessError.usage
    }
    print(try search(bound: bound, target: target))
} catch {
    FileHandle.standardError.write(Data("\(error)\n".utf8))
    exit(1)
}
