import { Avatar } from "../enums/avatar";
import { Tiles } from "../enums/tiels";

export interface CellPosition{
    tiles: Tiles,
    actualContains?: Avatar,
    correctContains?: Avatar,
}