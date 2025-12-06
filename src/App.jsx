import React from 'react';
import { Layout } from './components/Layout';
import { ProfileHeader } from './components/ProfileHeader';
import { IdentityFitCard } from './components/IdentityFitCard';
import { StyleModelCard } from './components/StyleModelCard';
import { ContextCard } from './components/ContextCard';
import { LogisticsCard } from './components/LogisticsCard';
import { AutonomyCard } from './components/AutonomyCard';

function App() {
  return (
    <Layout>
      <ProfileHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Column 1 - Tall Card */}
        <div className="space-y-6">
          <IdentityFitCard />
        </div>

        {/* Column 2 */}
        <div className="space-y-6">
          <StyleModelCard />
          <ContextCard />
        </div>

        {/* Column 3 */}
        <div className="space-y-6">
          <LogisticsCard />
          <AutonomyCard />
        </div>
      </div>
    </Layout>
  );
}

export default App;
