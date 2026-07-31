import { AvatarInfo } from "./AvatarInfo";
import { CellPosition } from "./CellPosition";

export interface Level {
    title: string,
    cellPosition: CellPosition[],
    avatars: AvatarInfo[],
    nRows: number,
    nCols: number,
}