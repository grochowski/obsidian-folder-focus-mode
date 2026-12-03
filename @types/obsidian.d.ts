import { TFile, View, WorkspaceLeaf, TAbstractFile } from 'obsidian';

declare module 'obsidian' {
  interface Workspace {
    getLeavesOfType(viewType: 'search' | 'file-explorer'): ExplorerLeaf[];
  }

  interface TAbstractFile {
	extension?: string;
  }
}

interface ExplorerLeaf extends WorkspaceLeaf {
  view: ExplorerView;
}

interface DomChild {
  file: TFile;
  collapseEl: HTMLElement;
  containerEl: HTMLElement;
}

interface ExplorerView extends View {
  fileItems: Record<string, FileItem>; // keyed by path
  ready: boolean; // true if fileItems is populated
  dom: { children: DomChild[]; changed: () => void };
  tree?: { infinityScroll?: InfinityScroll }; // Obsidian 1.6+ virtualized file tree
}

// Virtualized list used by the file explorer. It caches the measured height of every
// item and sizes the scroll area from that cache.
interface InfinityScroll {
  invalidateAll?: () => void;
}

interface FileItem {
  titleEl: HTMLDivElement;
  titleInnerEl: HTMLDivElement;
  el: HTMLElement;
}
