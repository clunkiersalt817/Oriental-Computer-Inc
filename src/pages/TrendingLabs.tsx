import React, { useState, useEffect } from 'react';
import { Monitor } from 'lucide-react';
import { listPublicDriveImages, driveImageUrl, type DriveImage } from '@/services/google';

const TrendingLabsPage: React.FC = () => {
  const [driveImages, setDriveImages] = useState<DriveImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<DriveImage | null>(null);
  const driveFolderId = import.meta.env.VITE_DRIVE_FOLDER_ID;

  useEffect(() => {
    if (driveFolderId) {
      listPublicDriveImages(driveFolderId)
        .then(imgs => setDriveImages(imgs))
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [driveFolderId]);

  return (
    <section className="pt-32 pb-24 relative z-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">Gallery</h2>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
            Trending Labs Setup
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Explore our recent NComputing lab installations across schools, colleges, and defense establishments.
          </p>
        </div>

        {!driveFolderId ? (
          <div className="glass-card p-12 text-center rounded-3xl border-dashed border-2 border-orange-200 dark:border-orange-800 max-w-2xl mx-auto">
            <Monitor size={48} className="mx-auto text-orange-400 mb-4" />
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Connect Google Drive</h4>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-xl mx-auto">
              To display your lab setup photos here automatically, create a folder named "photos" in your Google Drive, make it public, and add your images.
            </p>
            <div className="bg-white/50 dark:bg-slate-800/50 p-4 rounded-xl inline-block text-left text-sm font-mono text-gray-700 dark:text-gray-300">
              Add <span className="font-bold">VITE_DRIVE_FOLDER_ID=your_folder_id</span> to .env
            </div>
          </div>
        ) : loading ? (
          <div className="text-center py-24">
            <div className="w-12 h-12 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">Loading photos from Drive...</p>
          </div>
        ) : driveImages.length === 0 ? (
          <div className="text-center py-24 text-gray-500 dark:text-gray-400 font-medium">
            No images found in the Drive folder.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {driveImages.map(img => (
                <div
                  key={img.id}
                  className="rounded-2xl overflow-hidden glass-card shadow-lg aspect-video group cursor-pointer"
                  onClick={() => setSelectedImage(img)}
                >
                  <img
                    src={driveImageUrl(img.id)}
                    alt="Trending Lab Setup"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                {driveImages.length} photo{driveImages.length !== 1 ? 's' : ''} from recent installations
              </p>
            </div>
          </>
        )}

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <div className="max-w-4xl max-h-[90vh] relative" onClick={e => e.stopPropagation()}>
              <img
                src={driveImageUrl(selectedImage.id)}
                alt="Trending Lab Setup Full"
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-3 -right-3 bg-white/20 hover:bg-white/40 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold transition-colors"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TrendingLabsPage;
