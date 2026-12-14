import { createSocket } from 'node:dgram'
import { lookup } from 'node:dns/promises'

export const DEFAULT_OSC_PORT = 9224

function oscString(text: string): Buffer {
	if (text.includes('\0')) throw new Error('OSC strings cannot contain NUL characters')
	const padded = Buffer.alloc(Math.ceil((Buffer.byteLength(text) + 1) / 4) * 4)
	padded.write(text)
	return padded
}

export function encodeOscMessage(address: string, argsText: string): Buffer {
	if (!address.startsWith('/') || address.length < 2 || /[\s#*,?[\]{}]/u.test(address)) {
		throw new Error('Enter a single OSC address beginning with /')
	}
	let args: unknown
	try {
		args = JSON.parse(argsText.trim() || '[]')
	} catch {
		throw new Error('Enter OSC arguments as a JSON array, for example [3, "Main Hall", true]')
	}
	if (!Array.isArray(args)) throw new Error('OSC arguments must be a JSON array')

	let tags = ','
	const values: Buffer[] = []
	for (const arg of args) {
		if (typeof arg === 'string') {
			tags += 's'
			values.push(oscString(arg))
		} else if (typeof arg === 'number' && Number.isFinite(Math.fround(arg))) {
			const value = Buffer.alloc(4)
			if (Number.isInteger(arg) && arg >= -0x80000000 && arg <= 0x7fffffff) {
				tags += 'i'
				value.writeInt32BE(arg)
			} else {
				tags += 'f'
				value.writeFloatBE(arg)
			}
			values.push(value)
		} else if (typeof arg === 'boolean') {
			tags += arg ? 'T' : 'F'
		} else if (arg === null) {
			tags += 'N'
		} else {
			throw new Error('OSC arguments must be strings, numbers, booleans or null')
		}
	}
	const packet = Buffer.concat([oscString(address), oscString(tags), ...values])
	if (packet.length > 65_507) throw new Error('OSC message is too large for UDP')
	return packet
}

export async function sendOscMessage(host: string, port: number, packet: Buffer, signal: AbortSignal): Promise<void> {
	// QPlayer listens on IPv4. Resolve before opening a socket and recheck the
	// action lifecycle, since a connection can change during DNS resolution.
	if (signal.aborted) return
	const { address } = await lookup(host, { family: 4 })
	if (signal.aborted) return
	const socket = createSocket('udp4')
	try {
		await new Promise<void>((resolve, reject) => {
			socket.send(packet, port, address, (error) => (error ? reject(error) : resolve()))
		})
	} finally {
		socket.close()
	}
}
