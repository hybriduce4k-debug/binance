import { AssetsOverview } from "@components/dashboard/AssetsOverview";

interface AssetsPageProps {
  searchParams: Promise<{ view?: string }>;
}

export default async function AssetsPage({ searchParams }: AssetsPageProps) {
  const { view } = await searchParams;
  return <AssetsOverview view={view} />;
}
