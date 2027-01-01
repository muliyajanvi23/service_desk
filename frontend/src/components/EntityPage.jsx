import React, { useEffect, useState } from "react";
import CommonTable from "./CommonTable";
import SearchBar from "./SearchBar";

const EntityPage = ({
  title,
  columns,
  getData,
  onAdd,
  onEdit,
  onDelete,
  onView
}) => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getData();

      const payload = Array.isArray(response)
        ? response
        : response?.data?.data ||
          response?.data?.users ||
          response?.data?.customers ||
          response?.data?.technicians ||
          response?.data?.repairs ||
          response?.data ||
          response?.users ||
          response?.customers ||
          response?.technicians ||
          response?.repairs ||
          response?.data ||
          [];

      setData(Array.isArray(payload) ? payload : []);
    } catch (err) {
      setError(
        err.message ||
        "Data could not be loaded."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredData = data.filter((item) =>
    Object.values(item).some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  const handleDelete = async (item) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirm) return;

    try {
      await onDelete(item._id || item.id);
      fetchData();
    } catch (err) {
      alert(
        err.message ||
        "Delete failed."
      );
    }
  };

  return (
    <div className="entity-page">
      <div className="page-heading">
        <h2>{title}</h2>

        {onAdd && (
          <button onClick={onAdd}>
            Add New
          </button>
        )}
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
        placeholder={`Search ${title}...`}
      />

      {error && <p className="error-text">{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <CommonTable
          columns={columns}
          data={filteredData}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete ? handleDelete : undefined}
        />
      )}
    </div>
  );
};

export default EntityPage;
