export interface How2StackModule {
  id: string;
  title: string;
  track: 'foundations' | 'exploitation';
  summary: string;
  videos: { id: string; label?: string }[];
  tags: string[];
}

export const HOW2STACK_MODULES: How2StackModule[] = [
  {
    id: 'endianness',
    title: 'Endianness',
    track: 'foundations',
    summary: 'How bytes and multi-byte integers are ordered in memory across little-endian and big-endian architectures.',
    videos: [{ id: 'T8E_JRqN0fY' }],
    tags: ['Memory', 'Architecture'],
  },
  {
    id: 'got-plt',
    title: 'Global Offset Table (GOT) & Procedure Linkage Table (PLT)',
    track: 'foundations',
    summary: 'How dynamically linked ELF binaries resolve external library functions at runtime using lazy binding.',
    videos: [{ id: 'B4-wVdQo040' }],
    tags: ['ELF', 'Linking'],
  },
  {
    id: 'debugging-exploits',
    title: 'How to Debug the Exploit',
    track: 'foundations',
    summary: 'Practical GDB / pwndbg workflow for inspecting registers, stack frames, and payloads during exploit development.',
    videos: [{ id: 'CWxDhp0OFzI' }],
    tags: ['GDB', 'Debugging'],
  },
  {
    id: 'buffer-overflow',
    title: 'Buffer Overflow',
    track: 'exploitation',
    summary: 'Stack buffer overflow fundamentals: abusing unsafe input functions (gets, scanf) to corrupt adjacent stack variables.',
    videos: [
      { id: '0_merdYty4Y', label: 'Part 1: Variable Overwrite (gets)' },
      { id: 'DiyFDCuyPqg', label: 'Part 2: Targeted Memory Overwrite (scanf)' },
    ],
    tags: ['BOF', 'Stack'],
  },
  {
    id: 'ret2win',
    title: 'Execution Flow Hijacking (ret2win)',
    track: 'exploitation',
    summary: 'Overwriting the saved return address on the stack to redirect execution to an arbitrary function.',
    videos: [{ id: '-VUtXwDm5yQ' }],
    tags: ['ret2win', 'Control Flow'],
  },
  {
    id: 'ret2shellcode',
    title: 'Shellcode Execution (ret2shellcode)',
    track: 'exploitation',
    summary: 'Injecting custom assembly shellcode onto the stack, defeating ASLR via leaked addresses, and jumping to your payload.',
    videos: [{ id: '6Yiupj3XHrM' }],
    tags: ['Shellcode', 'ASLR'],
  },
  {
    id: 'integer-overflow',
    title: 'Integer Overflow / Underflow',
    track: 'exploitation',
    summary: 'Binary arithmetic, signedness bugs, truncation, and integer wrap-around vulnerabilities.',
    videos: [{ id: 'Mfaq4PW8H1I' }],
    tags: ['Integer Overflow', 'Signedness'],
  },
  {
    id: 'format-string',
    title: 'Format String Vulnerability',
    track: 'exploitation',
    summary: 'How unvalidated printf format strings work under the hood and how to abuse them to leak stack memory.',
    videos: [{ id: '0-ulL3Y0MS8' }],
    tags: ['Format String', 'Info Leak'],
  },
  {
    id: 'pie-canary-bypass',
    title: 'PIE & Stack Canary Bypass',
    track: 'exploitation',
    summary: 'Leaking stack canaries and dynamic binary base addresses to bypass modern mitigations and regain control flow.',
    videos: [{ id: 'FpKL2cAlJbM' }],
    tags: ['PIE', 'Canary'],
  },
  {
    id: 'got-overwrite',
    title: 'GOT Overwrite',
    track: 'exploitation',
    summary: 'Arbitrary memory writes with %n format specifiers to hijack Global Offset Table entries and redirect execution.',
    videos: [{ id: '9SWYvhY5dYw' }],
    tags: ['GOT', '%n Write'],
  },
  {
    id: 'rop',
    title: 'Return Oriented Programming (ROP)',
    track: 'exploitation',
    summary: 'Chaining existing executable gadgets in memory to bypass non-executable stacks (NX/DEP).',
    videos: [{ id: '8zRoMAkGYQE' }],
    tags: ['ROP', 'NX Bypass'],
  },
  {
    id: 'ret2libc',
    title: 'Return to Libc (ret2libc)',
    track: 'exploitation',
    summary: 'Multi-stage exploitation: leaking libc addresses via PLT/GOT, identifying the remote libc version, and calling system("/bin/sh").',
    videos: [{ id: 'TTCz3kMutSs' }],
    tags: ['ret2libc', 'ROP'],
  },
  {
    id: 'mprotect-stack',
    title: 'Making the Stack Executable with mprotect',
    track: 'exploitation',
    summary: 'Bypassing NX by leaking __libc_stack_end, calculating page-aligned boundaries, and crafting a malicious mprotect(2) call.',
    videos: [{ id: 'r_tysAKIELs' }],
    tags: ['mprotect', 'NX Bypass'],
  },
  {
    id: 'advanced-format-string',
    title: 'Advanced Format String Attacks',
    track: 'exploitation',
    summary: 'Deep dive into vfprintf internal buffers and advanced exploitation primitives abusing %s and %n specifiers.',
    videos: [
      { id: 'K690__BET10', label: 'vfprintf Internal Buffer' },
      { id: 'FF8SRxMP8Bc', label: 'Abusing %s and %n' },
    ],
    tags: ['Format String', 'glibc Internals'],
  },
];
