const API_BASE = "http://localhost:3001/api";

// ── Types ──

export interface GasStat {
    label: string;
    value: string;
    unit: string;
    change: string;
    color: string;
    icon: string;
}

export interface ChartDataPoint {
    time: string;
    aqi: number;
    nox: number;
    co2: number;
}

export interface CaptureHub {
    name: string;
    city: string;
    status: string;
    fill: number;
}

export interface DashboardData {
    currentAqi: { value: number; status: string; changeText: string };
    gasStats: GasStat[];
    chartData: ChartDataPoint[];
    captureHubs: CaptureHub[];
}

export interface Hotspot {
    x: number;
    y: number;
    size: number;
    color: string;
    label: string;
    aqi: number;
}

export interface EcoNode {
    id: string;
    dist: string;
    aqi: number;
}

export interface CaptureStats {
    co2Captured: { value: number; unit: string };
    fuelProduced: { value: number; unit: string };
    activeVehicles: { value: number; unit: string };
}

export interface Truck {
    id: string;
    from: string;
    to: string;
    status: string;
    eta: string;
}

export interface Alert {
    title: string;
    message: string;
    severity: string;
}

export interface LogisticsData {
    trucks: Truck[];
    alerts: Alert[];
}

// ── Fetch Helpers ──

async function fetchJson<T>(url: string): Promise<T> {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
    return res.json();
}

export function fetchDashboard(): Promise<DashboardData> {
    return fetchJson<DashboardData>(`${API_BASE}/dashboard`);
}

export function fetchHotspots(search?: string): Promise<{ hotspots: Hotspot[] }> {
    const params = search ? `?search=${encodeURIComponent(search)}` : "";
    return fetchJson(`${API_BASE}/map/hotspots${params}`);
}

export function fetchMapNodes(): Promise<{ nodes: EcoNode[] }> {
    return fetchJson(`${API_BASE}/map/nodes`);
}

export function fetchCaptureStats(): Promise<CaptureStats> {
    return fetchJson<CaptureStats>(`${API_BASE}/capture/stats`);
}

export function fetchLogistics(): Promise<LogisticsData> {
    return fetchJson<LogisticsData>(`${API_BASE}/capture/logistics`);
}

export interface ContactPayload {
    name: string;
    email: string;
    message: string;
}

export interface ContactResponse {
    success: boolean;
    message: string;
    error?: string;
}

export async function submitContactForm(payload: ContactPayload): Promise<ContactResponse> {
    const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to submit");
    return data;
}
