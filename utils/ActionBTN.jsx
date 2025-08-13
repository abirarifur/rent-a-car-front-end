import { Tooltip } from "antd";

export default function ActionBTN({ children, onClick, toolText }) {
  return (
    <Tooltip title={toolText}>
      <button
        type="button"
        className="h-8 w-8 rounded-lg flex justify-center items-center border hover:text-primary hover:border-primary transition duration-300"
        onClick={onClick}
      >
        {children}
      </button>
    </Tooltip>
  );
}
