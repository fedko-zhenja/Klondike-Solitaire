import { useGameContext } from "../../context/GameContext";
import "./StockCard.css";

export const StockCard = () => {
  const { moveTopCardFromStockToWaste } = useGameContext();

  return <div className="card-stock card-stock_back" onClick={moveTopCardFromStockToWaste}></div>;
};
