import { Fragment } from "react";
import { str } from "@/lib/safe";

// ข้อความที่มี \n ให้ขึ้นบรรทัดใหม่
export default function Lines({ text }) {
  return str(text)
    .split("\n")
    .map((line, i) => (
      <Fragment key={i}>
        {i > 0 ? <br /> : null}
        {line}
      </Fragment>
    ));
}
