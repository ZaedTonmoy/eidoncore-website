import TeamProfileTemplate from "@/components/TeamProfileTemplate";
import { TEAM_PROFILES } from "@/content/team-data";

export default function ZaedProfilePage() {
  return <TeamProfileTemplate profile={TEAM_PROFILES.zaed} />;
}
