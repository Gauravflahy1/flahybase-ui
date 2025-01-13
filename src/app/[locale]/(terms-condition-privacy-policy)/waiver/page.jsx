
const WaiverPage = () => {
    const heading = "LIMITATIONS AND DISCLAIMER"
    const waiverDisclaimers = [
        'Please note that inconclusive results do not rule out the possibility of underlying health issues.',
        'You understand that the interpretation of the results, including any potential inaccuracies, is not the responsibility of FLH Technologies Private Limited (hereinafter referred to as “Flahy”). The interpretation of this report is inherently subjective and may differ among healthcare providers, as each healthcare provider may take into consideration other relevant factors they may be aware of regarding the patient’s medical history and other relevant clinical information.',
        'Flahy disclaims any liability for claims, demands, or liabilities related to treatment decisions, adverse effects arising from such treatments, or any actions taken based on this report.',
        'You agree that measurements of immunity should be considered in the context of your medical history and in conjunction with other diagnostic procedures and comprehensive clinical evaluations. There is a possibility that, due to reasons such as errors during sample collection and labelling, storage, processing, quality or technical errors, this result may be inaccurate and you agree that Flahy shall not be liable for any claim, loss, or liability arising out of or in connection with the report in such situation, including but not limited to the partial or inaccurate result.',
        'This report is generated within a specific timeframe known as the turnaround time (TAT). However, the actual TAT may differ based on the complexity of the analysis required and information provided along with the sample. We cannot be held liable for any delays that occur beyond the mentioned TAT.',
        'This report is strictly not a medical diagnostic report and you acknowledge and accept that the report is intended solely for informational purposes and shall not be construed as a medical certificate, medical laboratory report, or diagnostic report. This report is not a substitute for professional medical advice, and you should consult a qualified healthcare professional for a comprehensive evaluation and interpretation of your result.',
        'FlahyRecovery conducts its analysis based solely on the observations derived from the submitted sample.',
        'The test is not intended for individuals under 18 years of age.',
        'You confirm that you have read and fully understand this waiver.'
      ];
  return (
    <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto p-8 max-w-4xl bg-white shadow-md rounded-lg">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2 pt-4">{heading}</h1>
          </header>
        <div className="text-base space-y-2">
          <ul className="list-decimal pl-6 text-gray-700 space-y-2">
            {waiverDisclaimers.map((disclaimer, index) => (
              <li key={index}>{disclaimer}</li>
            ))}
          </ul>
        </div>
        </div>
    </div>
  )
}

export default WaiverPage
