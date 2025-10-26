import AdPlaceholder from '../AdPlaceholder';

export default function AdPlaceholderExample() {
  return (
    <div className="p-8 space-y-6">
      <AdPlaceholder size="banner" />
      <AdPlaceholder size="sidebar" />
      <AdPlaceholder size="footer" />
    </div>
  );
}
