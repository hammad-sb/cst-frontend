"use client"

import { Accordion, AccordionItem, Input, Switch } from "@heroui/react"
import { ArrowUpRight, ChevronDown } from "@/components/shared/Icons"

function DetailRow({
  label,
  value,
  bold = false,
  link = false
}: {
  label: string
  value: string
  bold?: boolean
  link?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <span className="text-sm text-mutedText">{label}</span>
      {link ? (
        <button className="focus-ring flex items-center gap-1 text-sm text-primaryText transition-colors duration-150 hover:text-white">
          {value}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      ) : (
        <span className={`text-sm text-primaryText ${bold ? "font-medium" : ""}`}>{value}</span>
      )}
    </div>
  )
}

export default function DetailsPanel({
  className = "",
  showCaseSummary = false
}: {
  className?: string
  showCaseSummary?: boolean
}) {
  return (
    <aside className={`h-full w-details shrink-0 overflow-y-auto border-l border-border bg-panel ${className}`}>
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold text-primaryText">Details</h2>
      </div>
      <div className="px-4 py-4">
        {showCaseSummary ? (
          <section className="border-b border-border pb-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-medium text-primaryText">Case</h3>
              <ChevronDown className="h-4 w-4 text-mutedText" />
            </div>
            <p className="text-sm leading-6 text-primaryText">
              Over the past weeks and months, an incres amount work has gone into bringing this is product.
            </p>
          </section>
        ) : null}
        <section className="space-y-1 border-b border-border py-5">
          <DetailRow label="Assignee" value="Jessica Miller" />
          <DetailRow label="Mentions" value="@" />
          <DetailRow label="Name" value="David Lee" bold />
          <DetailRow label="Email" value="david@codz.com" />
        </section>
        <section className="space-y-1 border-b border-border py-5">
          <DetailRow label="Payment" value="Refund" link />
          <DetailRow label="Notification" value="$9" />
          <DetailRow label="Slots" value="$29" />
        </section>
        <section className="space-y-3 border-b border-border py-5">
          <h3 className="text-sm text-mutedText">Actions</h3>
          <DetailRow label="Data" value="Content" />
          <DetailRow label="Data" value="Download" link />
          <DetailRow label="Data" value="Copy URL" link />
          <div className="flex items-center justify-between gap-3 py-1">
            <span className="text-sm text-mutedText">Data</span>
            <Input
              aria-label="Data value"
              defaultValue="500"
              size="sm"
              variant="bordered"
              className="w-20"
              classNames={{
                inputWrapper: "h-8 min-h-8 rounded-full border-border bg-card data-[hover=true]:border-border"
              }}
            />
          </div>
          <div className="flex items-center justify-between gap-3 py-1">
            <span className="text-sm text-mutedText">Data</span>
            <Switch
              aria-label="Data toggle"
              defaultSelected
              size="sm"
              classNames={{
                base: "inline-flex flex-row-reverse items-center",
                wrapper:
                  "h-6 w-10 min-w-10 bg-card border border-border px-0.5 group-data-[selected=true]:bg-accentBlue group-data-[selected=true]:border-accentBlue",
                thumb: "h-4 w-4 bg-white shadow-none group-data-[selected=true]:ml-4",
                hiddenInput: "focus-visible:outline-none"
              }}
            />
          </div>
        </section>
        <section className="border-b border-border py-5">
          <Accordion variant="light" defaultExpandedKeys={[]} className="px-0">
            <AccordionItem
              key="analysis"
              aria-label="Analysis"
              title={<span className="text-sm text-primaryText">Analysis</span>}
              indicator={<ChevronDown className="h-4 w-4 text-mutedText" />}
              classNames={{
                base: "px-0",
                trigger: "px-0 py-0",
                content: "pt-4 pb-0"
              }}
            >
              <div className="space-y-2">
                <DetailRow label="Refund" value="%22" />
                <DetailRow label="Dispute" value="%15" />
              </div>
            </AccordionItem>
          </Accordion>
        </section>
        <section className="py-5">
          <Accordion variant="light" defaultExpandedKeys={["delete"]} className="px-0">
            <AccordionItem
              key="delete"
              aria-label="Delete"
              title={<span className="text-sm text-primaryText">Delete</span>}
              indicator={<ChevronDown className="h-4 w-4 text-mutedText" />}
              classNames={{
                base: "px-0",
                trigger: "px-0 py-0",
                content: "pt-4 pb-0"
              }}
            >
              <p className="text-sm leading-6 text-mutedText">
                This customer has 1 transaction in Stripe and cannot be permanently deleted. You can only archive.
              </p>
              <div className="mt-3 flex items-center gap-4">
                <button className="focus-ring flex items-center gap-1 text-sm text-primaryText transition-colors duration-150 hover:text-white">
                  Archive
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button className="focus-ring flex items-center gap-1 text-sm text-primaryText transition-colors duration-150 hover:text-white">
                  Delete
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </aside>
  )
}
