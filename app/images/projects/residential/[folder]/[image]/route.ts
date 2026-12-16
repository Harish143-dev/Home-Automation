import residentialProjectNames from "@/backend/src/config/residentialProjectNames.cjs";

export async function GET(_request: Request, context: { params: Promise<{ folder: string; image: string }> }) {
  const { folder, image } = await context.params;
  const match = residentialProjectNames.formerResidentialImageFolders.find(({ formerImageFolder }) => formerImageFolder === folder);
  if (!match || !/\.(?:avif|jpe?g|png|webp)$/i.test(image)) return new Response(null, { status: 404 });

  return new Response(null, {
    status: 308,
    headers: { Location: `/images/projects/residential/${match.slug}/${encodeURIComponent(image)}` },
  });
}
