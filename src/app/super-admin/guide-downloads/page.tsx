import { desc, eq } from "drizzle-orm";
import { DeskPageHeader } from "@/components/super-admin/desk-ui";
import { guideDownloadLeads } from "@/db/schema/tables";
import { getDb } from "@/db/client";
import { formatIndianMobile } from "@/lib/classifieds/phone-gate";
import { formatDeskStamp } from "@/lib/super-admin/desk-format";

export const dynamic = "force-dynamic";

export default async function GuideDownloadsPage() {
  const rows = await getDb()
    .select()
    .from(guideDownloadLeads)
    .where(eq(guideDownloadLeads.assetSlug, "homemade-butter-20-mistakes-tamil"))
    .orderBy(desc(guideDownloadLeads.createdAt))
    .limit(200);

  return (
    <div className="space-y-6">
      <DeskPageHeader
        title="Guide downloads"
        lede="Email or mobile left before the Tamil butter-mistakes PDF. The file itself is not public."
      />
      <p className="text-sm text-zinc-600 dark:text-zinc-300">{rows.length} shown, newest first.</p>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <tr>
              <th className="px-3 py-2 font-medium">When</th>
              <th className="px-3 py-2 font-medium">Email</th>
              <th className="px-3 py-2 font-medium">Mobile</th>
              <th className="px-3 py-2 font-medium">Language</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="px-3 py-4 text-zinc-500" colSpan={4}>
                  No downloads yet.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="border-t border-zinc-200 dark:border-zinc-800">
                  <td className="px-3 py-2 whitespace-nowrap">{formatDeskStamp(row.createdAt)}</td>
                  <td className="px-3 py-2">{row.email ?? "—"}</td>
                  <td className="px-3 py-2">
                    {row.phoneE164 ? formatIndianMobile(row.phoneE164.slice(2)) : "—"}
                  </td>
                  <td className="px-3 py-2">{row.locale}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
