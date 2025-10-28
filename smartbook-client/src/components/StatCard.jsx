export default function StatCard({ title, value, color }) {
    return (
        <div className={`p-4 rounded-xl shadow-md text-white ${color}`}>
            <h3 className="text-sm opacity-80">{title}</h3>
            <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
    );
}
