import DashboardLayout from "../../../components/layouts/DashboardLayout";
import "./resumeBuilder.scss";
const ResumeBuilder = () => {
    return (
        <DashboardLayout
            title="AI Resume Builder"
            description="Create a professional resume with AI assistance"
        >
            <div className="resume-coming-soon">
                <div>✦</div>
                <h1>AI Resume Builder</h1>
                <p>
                    Build professional resumes with AI-powered assistance.
                    This feature is coming soon!
                </p>
                <span>COMING SOON</span>
            </div>
        </DashboardLayout>
    );
};

export default ResumeBuilder;