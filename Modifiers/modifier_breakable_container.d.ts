// AUTO-GENERATED - do not edit.
/**
 * The game's mark on a container a hero breaks for what it drops, such as a Dark Carnival crate.
 * The server shows a crate's drop by the material group it gives the crate: `style1` (green) for
 * the health potion, `style2` (blue) for the mana potion, the default for any other drop. A crate
 * that holds a bonus chicken instead takes `style1` or `style2` at random.
 */
declare class modifier_breakable_container extends Modifier {
	/**
	 * The data of the item breaking the container drops, as its material group shows it;
	 * `undefined` for a container in the default group, whose drop does not show.
	 */
	public get DropData(): Nullable<AbilityData>
	/** Health its drop (`DropData`) gives `target` as it is taken; 0 when it heals none or does not show. */
	public GetHealthRestore(target: Unit): number
	/** Mana its drop (`DropData`) gives `target` as it is taken; 0 when it gives none or does not show. */
	public GetManaRestore(target: Unit): number
}
