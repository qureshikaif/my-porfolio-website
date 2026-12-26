/** Code card pinned to the right side of the hero. */
const HeroCodeEditor = () => (
  <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block xl:right-12">
    <div className="w-[22rem] overflow-hidden rounded-xl border border-gray-700 bg-[#0c1519]">
      <div className="border-b border-white/10 bg-white/5 px-4 py-2.5 font-mono text-[11px] text-gray-400">
        developer.ts
      </div>
      <pre className="px-4 py-4 font-mono text-xs leading-6 text-gray-300">
        <span className="text-blue-400">const</span> developer = {"{\n"}
        {"  name: "}
        <span className="text-cyan-300">{'"Kaif Qureshi"'}</span>
        {",\n  role: "}
        <span className="text-cyan-300">{'"Full Stack Developer"'}</span>
        {",\n  stack: [\n    "}
        <span className="text-cyan-300">{'"MERN"'}</span>
        {",\n    "}
        <span className="text-cyan-300">{'"Next.js"'}</span>
        {",\n    "}
        <span className="text-cyan-300">{'"React Native"'}</span>
        {",\n  ],\n  location: "}
        <span className="text-cyan-300">{'"Karachi, Pakistan"'}</span>
        {",\n};"}
      </pre>
    </div>
  </div>
);

export default HeroCodeEditor;
