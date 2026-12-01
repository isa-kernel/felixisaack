import "./globals.css";

import { ReactNode } from "react";
import StructuredData from "@/components/schema/StructuredData";
import { organizationSchema } from "@/lib/schema/organization";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata =
  createMetadata();

type Props = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: Props) {
  return (
    <html lang="en">
      <body>
        <StructuredData
          data={organizationSchema}
        />

        {children}
      </body>
    </html>
  );
}