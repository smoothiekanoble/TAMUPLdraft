"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface AccordionItem {
  id: string
  title: string
  content: string
}

interface AccordionProps {
  items: AccordionItem[]
}

export default function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null)

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className="border border-neutral-600 overflow-hidden">
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between p-4 bg-card hover:bg-neutral-700 transition-colors text-left"
              aria-expanded={isOpen}
            >
              <span className="font-semibold">{item.title}</span>
              <ChevronDown size={20} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && (
              <div className="p-4 bg-neutral-800 border-t border-neutral-600 text-muted-foreground">{item.content}</div>
            )}
          </div>
        )
      })}
    </div>
  )
}
