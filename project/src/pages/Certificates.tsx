import { Download, Share2, Award, Search, Filter } from 'lucide-react';

export function Certificates() {
  const certificates = [
    {
      id: 1,
      title: 'Full-Stack Web Development',
      issuer: 'SkillForge AI',
      completedDate: '2024-01-15',
      skillsVerified: ['React', 'Node.js', 'MongoDB', 'JavaScript'],
      credentialId: 'SF-2024-001-FSWD',
      verificationUrl: 'https://verify.skillforge.ai/SF-2024-001-FSWD',
      grade: 'A+',
      hours: 48,
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      title: 'Advanced JavaScript & ES6+',
      issuer: 'SkillForge AI',
      completedDate: '2024-01-08',
      skillsVerified: ['JavaScript', 'ES6+', 'Async/Await', 'Modules'],
      credentialId: 'SF-2024-002-AJS',
      verificationUrl: 'https://verify.skillforge.ai/SF-2024-002-AJS',
      grade: 'A',
      hours: 32,
      image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      title: 'React Development Mastery',
      issuer: 'SkillForge AI',
      completedDate: '2023-12-20',
      skillsVerified: ['React', 'Redux', 'React Router', 'Testing'],
      credentialId: 'SF-2023-045-RDM',
      verificationUrl: 'https://verify.skillforge.ai/SF-2023-045-RDM',
      grade: 'A+',
      hours: 40,
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];



  const handleDownload = (certificate: any) => {
    // Simulate certificate download
    alert(`Downloading certificate: ${certificate.title}`);
  };

  const handleShare = (certificate: any) => {
    // Simulate sharing
    navigator.clipboard.writeText(certificate.verificationUrl);
    alert('Certificate verification link copied to clipboard!');
  };


  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Certificates</h1>
        <p className="text-gray-600 mt-1">
          Showcase your skills with certificates from completed courses.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <div className="relative w-full md:w-auto flex-grow">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search certificates..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="text-gray-700">Filter</span>
        </button>
      </div>

      {/* Certificate Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert) => (
          <div key={cert.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 overflow-hidden">
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 p-6 flex justify-center items-center">
              <Award className="w-24 h-24 text-primary-500" />
            </div>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">{cert.title}</h2>
              <p className="text-sm text-gray-500 mb-4">Issued on: {cert.completedDate}</p>
              <div className="flex items-center space-x-4">
                <button
                  className="flex items-center space-x-2 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                  onClick={() => handleDownload(cert)}
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
                <button
                  className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
                  onClick={() => handleShare(cert)}
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}