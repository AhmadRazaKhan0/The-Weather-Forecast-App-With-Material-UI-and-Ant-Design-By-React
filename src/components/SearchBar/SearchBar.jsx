import { useState } from "react";
import { Input, Button } from "antd";
import { SearchOutlined, EnvironmentOutlined } from "@ant-design/icons";
import "./SearchBar.scss";

function SearchBar({ onSearch, onLocation }) {
  const [city, setCity] = useState("");

  function handleSearch() {
    const value = city.trim();
    if (!value) return;

    onSearch(value);
    setCity("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  return (
    <div className="search-bar">
      <Input
        size="large"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter city name"
      />

      <div className="search-actions">
        <Button
          type="primary"
          icon={<SearchOutlined />}
          onClick={handleSearch}
        >
          Search
        </Button>

        <Button
          icon={<EnvironmentOutlined />}
          onClick={onLocation}
        >
          My Location
        </Button>
      </div>
    </div>
  );
}

export default SearchBar;