import { useGameContext } from "../../context/GameContext";
import "../Card.css";

export const StockCard = () => {
  const { moveTopCardFromStockToWaste } = useGameContext();

  return <div className="card-stock card-stock_back" onClick={moveTopCardFromStockToWaste}></div>;
};
