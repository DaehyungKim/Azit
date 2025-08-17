export type ActionState<T = null> = {
    error?: string | null,
    data?: T | null,
}

export type PanelProps = {
    title: string;
    children: React.ReactNode;
    className?: string
}
