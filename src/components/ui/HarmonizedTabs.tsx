'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TabItem } from '@/types/navigation';
import clsx from 'clsx';

interface HarmonizedTabsProps {
  tabs: TabItem[];
  activeTabId: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export function HarmonizedTabs({
  tabs,
  activeTabId,
  onTabChange,
  className
}: HarmonizedTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll l'onglet actif au centre sur mobile
  useEffect(() => {
    if (scrollRef.current) {
      const activeElement = scrollRef.current.querySelector<HTMLElement>('[data-active="true"]');
      if (activeElement) {
        const containerWidth = scrollRef.current.offsetWidth;
        const elementLeft = activeElement.offsetLeft;
        const elementWidth = activeElement.offsetWidth;
        scrollRef.current.scrollTo({
          left: elementLeft - containerWidth / 2 + elementWidth / 2,
          behavior: 'smooth'
        });
      }
    }
  }, [activeTabId]);

  if (!tabs || tabs.length === 0) return null;

  return (
    <div className={clsx('relative w-full', className)}>
      {/* Conteneur défilable sans scrollbar avec padding de confort */}
      <div
        ref={scrollRef}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 px-0.5 border-b border-surface-border"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              data-active={isActive ? 'true' : 'false'}
              className={clsx(
                'relative flex items-center gap-2 px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors select-none cursor-pointer',
                isActive
                  ? 'text-ink-primary font-semibold'
                  : 'text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle rounded-lg'
              )}
            >
              {/* Ligne inférieure indicatrice active style shadcn/ui tabs */}
              {isActive && (
                <motion.div
                  layoutId="activeSubTabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-clinical-primary rounded-full z-10"
                  transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                />
              )}

              <span className="relative z-10">{tab.label}</span>

              {/* Badge de compteur épuré */}
              {typeof tab.count === 'number' && (
                <span
                  className={clsx(
                    'relative z-10 text-[11px] px-1.5 py-0.2 rounded-full font-mono font-medium border',
                    isActive
                      ? 'bg-surface-subtle text-ink-primary border-surface-border font-semibold'
                      : tab.badgeColor === 'warning'
                      ? 'bg-status-warning-bg text-status-warning-text border-status-warning-border'
                      : tab.badgeColor === 'critical'
                      ? 'bg-status-critical-bg text-status-critical-text border-status-critical-border'
                      : 'bg-surface-subtle text-ink-muted border-surface-border'
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
