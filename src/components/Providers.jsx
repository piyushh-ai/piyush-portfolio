"use client";

import { LoaderProvider } from "@/context/LoaderContext";
import useLenis from "@/hooks/useLenis";
import StartingLoader from "@/components/StartingLoader";
import Stairs from "@/components/common/Stairs";
import CustomCursor from "@/components/common/CustomCursor";

function ProvidersInner({ children }) {
  useLenis();
  return (
    <>
      <CustomCursor />
      <StartingLoader />
      <Stairs>{children}</Stairs>
    </>
  );
}

export default function Providers({ children }) {
  return (
    <LoaderProvider>
      <ProvidersInner>{children}</ProvidersInner>
    </LoaderProvider>
  );
}
