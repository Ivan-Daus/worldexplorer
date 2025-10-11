import GraficaPaisesRegion from "./GraficaPaisesRegion";
import GraficaPaisesPoblacion from "./GraficaPaisesPoblacion";

export default function DashboardGraficas({ datos }) {
    return (
        <div className="flex justify-between gap-4 mt-6">
            <div className="w-1/2">
                <GraficaPaisesRegion datos={datos} />
            </div>
            <div className="w-1/2">
                <GraficaPaisesPoblacion datos={datos} />
            </div>
        </div>
    );
}
