"use client";

import { Component, type ReactNode } from "react";

/**
 * Keeps one coin that fails to render from taking its whole page with it.
 * Coins carry text and metadata written by strangers.
 */
export class CoinBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
