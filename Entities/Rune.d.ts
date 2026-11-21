// AUTO-GENERATED - do not edit.
/** A rune lying on the map, which `Unit.PickupRune` picks up. */
declare class Rune extends Entity {
	/** The rune's kind, `DOTA_RUNES`; `DOTA_RUNE_INVALID` until the server sends it. */
	public Type: DOTA_RUNES
	/** A time the server sends with the rune; 0 until it does. */
	public readonly RuneTime = 0
	/** A team number the server sends for where the rune lies; 0 until it does. */
	public readonly MapLocationTeam = 0
	/** A name the server sends for where the rune lies; "" until it does. */
	public readonly Location = ""
	/**
	 * The entity's name when the server gives one; otherwise {@link FullName}, with `invis` and
	 * `regen` for `invisibility` and `regeneration`.
	 */
	public get Name(): string
	/**
	 * The rune's kind spelled out: `doubledamage`, `haste`, `illusion`, `invisibility`,
	 * `regeneration`, `bounty`, `arcane`, `water`, `xp`, `shield` or `unknown`; "" until the
	 * server sends {@link Type}.
	 */
	public get FullName(): string
	/**
	 * Sets {@link Name} and {@link FullName} from {@link Type}. The SDK calls it each time the
	 * type arrives.
	 */
	public SetRuneName(): void
}
