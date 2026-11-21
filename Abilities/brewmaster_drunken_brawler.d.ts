// AUTO-GENERATED - do not edit.
declare class brewmaster_drunken_brawler extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_brewmaster_drunken_brawler_brewed_up"
	public IsBuff(): this is IBuff
	/** The fighter Drunken Brawler is in, as the server sends it; `EARTH_FIGHTER` until it does. */
	public BrawlActive: BrawlActive
	public get TexturePath(): string
}
