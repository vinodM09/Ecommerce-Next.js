import ThreeDotLoader from "../components/ThreeDotLoader";

export default function RecommendationsLoading() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="glass rounded-3xl px-12 py-8 animate-scale-in">
                <ThreeDotLoader size="lg" />
            </div>
        </div>
    );
}
