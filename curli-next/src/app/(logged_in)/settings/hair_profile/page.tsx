import { Field, FieldDescription, FieldLabel } from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";
import { useState } from "react";

export default function hairProfilePage() {
  const [name, setName] = useState();
  return (
    <div className="flex flex-col ">
      <Field className="flex flex-row">
        <FieldLabel htmlFor="name">Name</FieldLabel>
        <p></p>
      </Field>
    </div>
  );
}
