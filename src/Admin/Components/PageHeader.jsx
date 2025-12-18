const PageHeader = ({ title, action }) => {
  return (
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">
        {title}
      </h1>
      {action}
    </div>
  );
};

export default PageHeader;
