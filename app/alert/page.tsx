import {
  AlertInfo,
  AlertWarning,
  AlertDanger,
  AlertSuccess,
} from "@/components/alert";

const TestAlert = () => {
  return (
    <div className="m-10">
      <AlertInfo title="Test Alert">This is a test alert</AlertInfo>
      <AlertSuccess title="Alert Success">
        Ini adalah peringatan keberhasilan
      </AlertSuccess>
      <AlertWarning title="Alert Warning">
        Ini adalah Peringatan hati-hati
      </AlertWarning>
      <AlertDanger title="Alert Danger">
        Ini adalah Peringatan bahaya
      </AlertDanger>
    </div>
  );
};

export default TestAlert;
