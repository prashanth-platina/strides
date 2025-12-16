import { AssessmentProvider, useAssessment } from './context/AssessmentContext';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { Round1Screen } from './screens/Round1Screen';
import { Round1FailScreen } from './screens/Round1FailScreen';
import { Round2IntroScreen } from './screens/Round2IntroScreen';
import { Round2Screen } from './screens/Round2Screen';
import { FinalSuccessScreen } from './screens/FinalSuccessScreen';
import { AnimatedBackground } from './components/layout/AnimatedBackground';

function AssessmentApp() {
  const { state } = useAssessment();

  switch (state.screen) {
    case 'welcome': return <WelcomeScreen />;
    case 'round1': return <Round1Screen />;
    case 'round1_fail': return <Round1FailScreen />;
    case 'round2_intro': return <Round2IntroScreen />;
    case 'round2': return <Round2Screen />;
    case 'final_success': return <FinalSuccessScreen />;
    default: return <WelcomeScreen />;
  }
}

function App() {
  return (
    <AssessmentProvider>
      <AnimatedBackground />
      <AssessmentApp />
    </AssessmentProvider>
  )
}

export default App


