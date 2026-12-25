import type { RouterOutputs } from "@basango/api/trpc/routers/_app";
import {
  EmptyProperty,
  Property,
  PropertyCard,
  PropertyLink,
  PropertyPanel,
} from "@basango/ui/components/property-panel";

import { formatDate } from "#dashboard/app/utils/formatters";

import { credibilityLabel } from "../credibility-label";

type SourcePropertiesProps = {
  source: RouterOutputs["sources"]["getById"];
};

export function SourceProperties({ source }: SourcePropertiesProps) {
  const { credibility } = source;

  return (
    <PropertyPanel label="Source properties">
      <PropertyCard title="Identity">
        <Property label="Name">{source.name}</Property>
        <Property label="Display name">{source.displayName || <EmptyProperty />}</Property>
        <Property label="Website">
          <PropertyLink className="break-all" href={source.url} rel="noreferrer" target="_blank">
            {source.url}
          </PropertyLink>
        </Property>
        <Property label="Updated">
          {source.updatedAt ? (
            formatDate(source.updatedAt.toISOString(), "PPp", false)
          ) : (
            <EmptyProperty>Never</EmptyProperty>
          )}
        </Property>
        <Property label="Identifier">
          <span className="break-all font-mono text-2xs">{source.id}</span>
        </Property>
      </PropertyCard>
      <PropertyCard title="Credibility">
        <Property label="Bias">
          <CredibilityValue value={credibility?.bias} />
        </Property>
        <Property label="Reliability">
          <CredibilityValue value={credibility?.reliability} />
        </Property>
        <Property label="Transparency">
          <CredibilityValue value={credibility?.transparency} />
        </Property>
      </PropertyCard>
    </PropertyPanel>
  );
}

function CredibilityValue({ value }: { value?: string }) {
  return value ? credibilityLabel(value) : <EmptyProperty>Unknown</EmptyProperty>;
}
