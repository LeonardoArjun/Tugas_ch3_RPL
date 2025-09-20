"use client";

import {
  ButtonDanger,
  ButtonSuccess,
  ButtonWarning,
  ButtonIkan,
  ButtonIkan2,
  ButtonIkan3,
} from "@/components/button";

const TestButton = () => {
  return (
    <div className="m-10">
      <ButtonSuccess
        type="button"
        onClick={() => alert("Success button clicked!")}
      >
        Success Button
      </ButtonSuccess>
      <ButtonWarning
        type="button"
        className="ml-2"
        onClick={() => alert("Warning button clicked!")}
      >
        Warning Button
      </ButtonWarning>
      <ButtonDanger
        type="button"
        className="ml-2"
        onClick={() => alert("Danger button clicked!")}
      >
        Danger Button
      </ButtonDanger>
      <ButtonIkan
        type="button"
        className="ml-2"
        onClick={() => alert("Ikan Tuna 20 ribu 1")}
      >
        Ikan Tuna
      </ButtonIkan>
      <ButtonIkan2
        type="button"
        className="ml-2"
        onClick={() => alert("Ikan Kerapu 12ribu 1")}
      >
        Ikan Kerapu
      </ButtonIkan2>
      <ButtonIkan3
        type="button"
        className="ml-2"
        onClick={() => alert("Ikan Teri 15ribu 1")}
      >
        Ikan Teri
      </ButtonIkan3>
    </div>
  );
};

export default TestButton;
