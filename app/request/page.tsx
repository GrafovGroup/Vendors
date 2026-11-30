import {
  IntakePage,
  intakeMetadata,
  type IntakePageProps,
} from "../intake/page-content";

export const generateMetadata = (props: IntakePageProps) =>
  intakeMetadata(props, "service");

export default function RequestPage(props: IntakePageProps) {
  return <IntakePage {...props} kind="service" />;
}
