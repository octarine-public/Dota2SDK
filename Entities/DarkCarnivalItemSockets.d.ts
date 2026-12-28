// AUTO-GENERATED - do not edit.
/**
 * An item's affix sockets in a Dark Carnival match (`DarkCarnivalAffixManager.ItemSockets`). It
 * is what the server sent when the list was read.
 */
declare class DarkCarnivalItemSockets {
	/** The item's networked fields as the server sent them. */
	public readonly properties: EntityPropertiesNode
	/** The item's handle. */
	public readonly ItemHandle: number
	/**
	 * The handle of the affix in each socket, `EntityManager.INVALID_HANDLE` for an empty one; a
	 * socket's index here is the one `DarkCarnivalSDK.MoveAffix` takes.
	 */
	public readonly AffixHandles: readonly number[]
	/** The item {@link ItemHandle} names; `undefined` while it names none on this client. */
	public get Item(): Nullable<Item>
	/**
	 * What the affixes in the sockets raise the item's own values by (`Ability.Raise`), amplifiers
	 * counted; `undefined` when none raises them.
	 */
	public get Raise(): Nullable<IItemRaise>
	/** The affix in socket `socket`; `undefined` for an empty one. */
	public AffixIn(socket: number): Nullable<Item>
	/**
	 * Percent more the item's other affixes give the amounts of the one in socket `socket`: the
	 * amplifiers' `affix_bonus_pct`, an `Adjacent` one's only from a socket beside it.
	 */
	public AmplifierOf(socket: number): number
}
