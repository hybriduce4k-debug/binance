import { FiatDepositPage } from "@components/dashboard/FiatDepositPage";

interface FiatDepositRouteProps {
  params: Promise<{ currency: string }>;
}

export default async function FiatDepositRoute({ params }: FiatDepositRouteProps) {
  const { currency } = await params;
  return <FiatDepositPage initialCurrency={currency} />;
}
