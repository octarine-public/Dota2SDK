// AUTO-GENERATED - do not edit.
/** A cosmetic item a unit wears; `Unit.MyWearables` holds a unit's. */
declare class Wearable extends Entity {
	/** The cosmetic's item definition index in the game's items; 0 until the server sends it. */
	public ItemDefinitionIndex: number
	/**
	 * The name the game's items give {@link ItemDefinitionIndex}; "" until the server sends the
	 * index, and when the game has no name for it.
	 */
	public ItemName: string
	/**
	 * The health bar height the game's items give the cosmetic; `undefined` when they give none.
	 * `Unit.HealthBarOffset` falls back to the first of the unit's wearables that has one.
	 */
	public HealthBarOffset: Nullable<number>
	/**
	 * The additional wearable the server pairs with this one; `undefined` while there is none or
	 * it is not on this client.
	 */
	public AdditionalWearable: Nullable<AdditionalWearable>
	/** {@link ItemName}, in place of the entity's name. */
	public get Name(): string
}
