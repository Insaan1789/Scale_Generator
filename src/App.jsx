import React, { useState, useEffect } from 'react';
import Layout from './components/layout/Layout';
import RootSelect from './components/controls/RootSelect';
import ScaleTypeSelect from './components/controls/ScaleTypeSelect';
import ScaleDisplay from './components/visualization/ScaleDisplay';
import Fretboard from './components/visualization/Fretboard';
import IntervalDisplay from './components/visualization/IntervalDisplay';
import { generateScale } from './engine/Scale';
import { SCALE_PRESETS } from './engine/Presets';

export default function App() {
  const [root, setRoot] = useState('C');
  const [selectedScale, setSelectedScale] = useState(SCALE_PRESETS[0]); // Default to Major
  const [customFormula, setCustomFormula] = useState('');
  const [scaleData, setScaleData] = useState(null);

  // Update scale data whenever inputs change
  useEffect(() => {
    let formula = selectedScale?.formula;

    // If custom formula is typed, use it
    if (customFormula) {
      formula = customFormula;
      if (selectedScale) setSelectedScale(null); // Clear preset selection if typing custom
    }
    // If preset selected and matches custom, keep it, otherwise clear custom
    else if (selectedScale) {
      // Normal preset mode
    }

    if (formula) {
      const data = generateScale(root, formula);
      setScaleData(data);
    }
  }, [root, selectedScale, customFormula]);

  const handlePresetSelect = (preset) => {
    setSelectedScale(preset);
    setCustomFormula(''); // Clear custom formula when picking a preset
  };

  const handleCustomChange = (val) => {
    setCustomFormula(val);
    setSelectedScale(null); // Deselect preset
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Controls Section */}
        {/* Controls Section */}
        <section className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 sm:p-8 backdrop-blur-sm mb-8 shadow-xl relative z-20">
          <RootSelect value={root} onChange={setRoot} />
          <ScaleTypeSelect
            selectedScale={selectedScale}
            onSelect={handlePresetSelect}
            customFormula={customFormula}
            onCustomChange={handleCustomChange}
          />
        </section>

        {/* Visualization Section */}
        <section className="relative z-10">
          <ScaleDisplay scaleData={scaleData} />
          <IntervalDisplay scaleData={scaleData} />
          <Fretboard scaleData={scaleData} />
        </section>
      </div>

      <footer className="mt-12 text-center text-zinc-600 text-sm py-8 border-t border-zinc-900">
        <p>© 2026 Scale Lab. Built for Musicians.</p>
      </footer>
    </Layout>
  );
}
