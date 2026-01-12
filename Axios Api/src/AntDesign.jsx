import React, { useState } from "react";
import { Button, Table, Input, Modal, Typography } from "antd";

const { Title, Text } = Typography;

const Antdesign = () => {
  // State for table data
  const [data, setData] = useState([]);
  // State for input
  const [inputValue, setInputValue] = useState("");
  // State for modal visibility
  const [isModalVisible, setIsModalVisible] = useState(false);
  // State for selected row
  const [selectedRow, setSelectedRow] = useState(null);

  // Table columns
  const columns = [
    {
      title: "Item",
      dataIndex: "item",
    },
    {
      title: "Action",
      render: (_, record) => (
        <Button
          type="dashed"
          onClick={() => {
            setSelectedRow(record);
            setIsModalVisible(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  // Add input value to table
  const handleAdd = () => {
    if (inputValue.trim() === "") return;
    setData([...data, { key: Date.now(), item: inputValue }]);
    setInputValue("");
  };

  // Modal OK button
  const handleModalOk = () => {
    setIsModalVisible(false);
    setSelectedRow(null);
  };

  return (
    <div style={{ padding: 24, maxWidth: 500 }}>
      <Title level={1}> Form with Table</Title>

      <Input
        placeholder="Type item here"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ marginBottom: 12 }}
      />
      <Button type="link" onClick={handleAdd}>
        Add to Table
      </Button>

      <Table
        columns={columns}
        dataSource={data}
        style={{ marginTop: 24 }}
        pagination={false}
      />

      <Modal
        title="Edit Item"
        visible={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
      >
        {selectedRow ? (
          <Text keyboard>Item: {selectedRow.item}(keyboard)</Text>
        ) : (
          <Text>No item selected</Text>
        )}
      </Modal>
    </div>
  );
};

// ✅ Export as Antdesign
export default Antdesign;
