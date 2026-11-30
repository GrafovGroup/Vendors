import {
  IntakePage,
  intakeMetadata,
  type IntakePageProps,
} from "../intake/page-content";

export const generateMetadata = (props: IntakePageProps) =>
  intakeMetadata(props, "partner");

export default function PartnerPage(props: IntakePageProps) {
  return <IntakePage {...props} kind="partner" />;
}
