// AUTO-GENERATED - do not edit.
/** A drop in a Dark Carnival arena, from a crate or a kill, that a hero takes by walking over it. */
declare class DarkCarnivalPickup extends Entity {
	/**
	 * The data of the item it gives: the item whose ground model (`Model`) it carries, the way
	 * the game models a drop. Items that share a model are the same drop, as the gold bags are;
	 * `undefined` for a drop no item's data names, and while its model is not known yet.
	 */
	public get ItemData(): Nullable<AbilityData>
	/**
	 * Health it gives `target` as it is taken: its item's `hp_restore` and the share
	 * `hp_restore_pct` of the pool; 0 for a drop that heals none.
	 */
	public GetHealthRestore(target: Unit): number
	/**
	 * Mana it gives `target` as it is taken: its item's `mana_restore` and the share
	 * `mana_restore_pct` of the pool; 0 for a drop that gives none.
	 */
	public GetManaRestore(target: Unit): number
}
