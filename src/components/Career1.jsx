import React, { useState, useEffect } from 'react';

function CareersTabs() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [animate, setAnimate] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    cv: null,
    message: '',
  });

  useEffect(() => {
    fetch('http://localhost/ugra/src/api/career.php')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then((data) => {
        setJobs(data);
        if (data.length > 0) {
          setSelectedJob(data[0]);
        }
      })
      .catch((err) => {
        console.error('Error fetching jobs:', err);
      });
  }, []);

  useEffect(() => {
    if (selectedJob) {
      setAnimate(true);
      setFormData((prev) => ({ ...prev, subject: selectedJob.title }));
      const timer = setTimeout(() => setAnimate(false), 500);
      return () => clearTimeout(timer);
    }
  }, [selectedJob]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData();
  data.append('job_title', formData.subject);
  data.append('name', formData.name);
  data.append('email', formData.email);
  data.append('phone', formData.phone);
  data.append('subject', formData.subject);
  data.append('message', formData.message);
  data.append('cv', formData.cv); // Append actual file

  try {
    const response = await fetch('http://localhost/ugra/src/api/application.php', {
      method: 'POST',
      body: data,
    });

    const result = await response.json();
    alert(result.message);
  } catch (error) {
    console.error('Error submitting application:', error);
    alert('There was an error submitting your application.');
  }

  setShowModal(false);
};


  return (
    <section className="bg-[#f5fff7] py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-[#043c33] font-geist mb-4">
            Explore Opportunities
          </h2>
          <p className="text-[#085C44] text-lg font-geist max-w-2xl mx-auto">
            Select a role to learn more and see where you fit in our growing team.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {jobs.map((job, index) => (
            <button
              key={job.id || index}
              onClick={() => setSelectedJob(job)}
              className={`px-6 py-2 rounded-full border font-geist transition-transform duration-300 ${
                selectedJob?.id === job.id
                  ? 'bg-[#085C44] text-white border-[#085C44] scale-110 shadow-lg'
                  : 'border-[#baf0e3] text-[#043c33] hover:bg-[#d4f5e5] hover:scale-105'
              }`}
              style={{ transformOrigin: 'center' }}
            >
              {job.title}
            </button>
          ))}
        </div>

        {/* Job Panel */}
        {selectedJob && (
          <div
            className={`bg-white rounded-3xl shadow-lg p-8 border border-[#d4f5e5] transition-all duration-500 ease-in-out ${
              animate ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
            }`}
            key={selectedJob.id}
          >
            <h3 className="text-2xl font-bold text-[#043c33] font-geist mb-4">
              {selectedJob.title}
            </h3>

            <div className="text-[#085C44] font-geist leading-relaxed space-y-4 mb-6">
              <p><strong>Department:</strong> {selectedJob.department}</p>
              <p><strong>Description:</strong> {selectedJob.description}</p>
              <p><strong>Responsibilities:</strong> {selectedJob.responsibilities}</p>
              <p><strong>Qualifications:</strong> {selectedJob.qualifications}</p>
              <p><strong>Experience Required:</strong> {selectedJob.experience_required}</p>
              
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="bg-[#085C44] text-white font-geist px-6 py-3 rounded-lg hover:bg-[#063b2e] transition"
            >
              Apply Now
            </button>
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-lg relative">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-4 text-xl font-bold text-[#043c33] hover:text-red-600"
              >
                ×
              </button>

              <h3 className="text-2xl mb-6 font-bold text-[#043c33] font-geist">
                Apply for {selectedJob?.title}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4 font-geist">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  required
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  required
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  required
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded"
                />
                <input
                  type="file"
                  name="cv"
                  accept=".pdf,.doc,.docx"
                  required
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded"
                />
                <textarea
                  name="message"
                  placeholder="Message"
                  rows="4"
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded"
                ></textarea>

                <button
                  type="submit"
                  className="bg-[#085C44] text-white px-6 py-2 rounded hover:bg-[#063b2e] transition"
                >
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default CareersTabs;
