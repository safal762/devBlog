import { Button } from "@/components/ui/button";
import { Children } from "react";

export function ButtonDefault({
  children, // this need to be children 
  type = "button",
  ...props
}) {
  return (
    <Button type={type} {...props}>
      {children}
    </Button>
  );
}