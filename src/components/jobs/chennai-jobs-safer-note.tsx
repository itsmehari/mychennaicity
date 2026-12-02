const COMPARE = [
  ["Place", "The area is named, such as Anna Nagar or Keelkattalai", "Often just “Chennai”, or no place at all"],
  ["Apply", "You contact the company on their page, email, or phone", "A personal number, and no company name"],
  ["Fee", "Free to read. We never ask you to pay to see a job", "Often asks you to pay a registration or training fee"],
  ["Posted by", "We read the notice before it goes up", "Anyone can forward it"],
  ["Who hires", "The company hires you. We never take your CV", "The person who sent it may be collecting CVs"],
] as const;

export function ChennaiJobsSaferNote() {
  return (
    <div className="mt-10" id="why-safer">
      <h2 className="text-2xl font-semibold tracking-tight text-[#16161d] sm:text-3xl">
        Why a job <span className="text-[#5b4dff] italic">here</span> is safer
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-[#5c5872]">
        You can see the company and the Chennai area. A job passed around on
        WhatsApp often leaves both out.
      </p>
      <div className="mt-5 overflow-x-auto rounded-3xl border border-[#eceaf3] bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#eceaf3] text-xs tracking-wide text-[#6d6886] uppercase">
              <th className="px-4 py-3 font-semibold sm:px-6"> </th>
              <th className="bg-[#f6f4ff] px-4 py-3 font-semibold text-[#3d348f] sm:px-6">
                On this page
                <span className="ml-2 rounded-full bg-[#5b4dff] px-2 py-0.5 text-[10px] font-semibold tracking-normal text-white normal-case">
                  Safer
                </span>
              </th>
              <th className="px-4 py-3 font-semibold sm:px-6">A WhatsApp forward</th>
            </tr>
          </thead>
          <tbody>
            {COMPARE.map(([label, here, there]) => (
              <tr key={label} className="border-b border-[#f1f0f5] last:border-0">
                <th className="px-4 py-4 font-semibold text-[#16161d] sm:px-6">{label}</th>
                <td className="bg-[#f6f4ff] px-4 py-4 text-[#2a2640] sm:px-6">{here}</td>
                <td className="px-4 py-4 text-[#5c5872] sm:px-6">{there}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
