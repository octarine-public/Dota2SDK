// AUTO-GENERATED - do not edit.
/** The menu Dota scripts build their settings in: menu-sdk's controls under the names they use. */
declare namespace Menu {
	/**
	 * As a type, {@link MenuSDK.AnyHandle}: any control or node. As a value,
	 * {@link MenuSDK.MenuFlags}: the switches the whole menu reads.
	 */
	type Base = MenuSDK.AnyHandle
	/**
	 * {@link MenuSDK.Node}, the tab, page or card {@link AddEntry}, {@link AddEntryDeep} and
	 * {@link MenuSDK.Node.AddNode} return.
	 */
	type Node = MenuSDK.Node
	/** {@link MenuSDK.Toggle}, the switch {@link MenuSDK.Node.AddToggle} returns. */
	type Toggle = MenuSDK.Toggle
	/** {@link MenuSDK.Slider}, the number slider {@link MenuSDK.Node.AddSlider} returns. */
	type Slider = MenuSDK.Slider
	/** {@link MenuSDK.Dropdown}, the pick of one option {@link MenuSDK.Node.AddDropdown} returns. */
	type Dropdown = MenuSDK.Dropdown
	/**
	 * {@link MenuSDK.MultiSelect}, the list of tickable options {@link MenuSDK.Node.AddMultiSelect}
	 * returns.
	 */
	type MultiSelect = MenuSDK.MultiSelect
	/** {@link MenuSDK.Keybind}, the key bind {@link MenuSDK.Node.AddKeybind} returns. */
	type KeyBind = MenuSDK.Keybind
	/** {@link MenuSDK.Button}, the button {@link MenuSDK.Node.AddButton} returns. */
	type Button = MenuSDK.Button
	/** {@link MenuSDK.ColorPicker}, the color control {@link MenuSDK.Node.AddColorPicker} returns. */
	type ColorPicker = MenuSDK.ColorPicker
	/** {@link MenuSDK.TextInput}, the text field {@link MenuSDK.Node.AddTextInput} returns. */
	type TextInput = MenuSDK.TextInput
	/**
	 * {@link MenuSDK.ImageSelector}, the row of image tiles {@link MenuSDK.Node.AddImageSelector} and
	 * {@link MenuSDK.Node.AddDynamicImageSelector} return.
	 */
	type ImageSelector = MenuSDK.ImageSelector
	type ImageSelectorArray = MenuSDK.ImageSelector
	/**
	 * {@link MenuSDK.ShortDescription}, the line of text {@link MenuSDK.Node.AddShortDescription}
	 * and {@link MenuSDK.Node.AddSectionHeader} return.
	 */
	type ShortDescription = MenuSDK.ShortDescription
	type DynamicImageSelector = MenuSDK.ImageSelector
	/**
	 * {@link MenuSDK.ParticlePicker}, the controls of one drawn shape that
	 * {@link MenuSDK.Node.AddParticlePicker} returns.
	 */
	type IMenuParticlePicker = MenuSDK.ParticlePicker
	/**
	 * {@link MenuSDK.Vector2Handle}, the position {@link MenuSDK.Node.AddVector2} keeps in two hidden
	 * sliders.
	 */
	type IMenuVector2 = MenuSDK.Vector2Handle
	/**
	 * {@link MenuSDK.PaletteColorToken}: the name of a palette color a theme can set, such as
	 * `"WindowBg"`.
	 */
	type PaletteColorToken = MenuSDK.PaletteColorToken
	/** {@link MenuSDK.IThemeSeeds}: what a theme is made of, the input of {@link BuildPalette}. */
	type IThemeSeeds = MenuSDK.IThemeSeeds
	/** {@link MenuSDK.IThemePalette}: the menu's colors by token, what {@link BuildPalette} makes. */
	type IThemePalette = MenuSDK.IThemePalette
	const Base: typeof MenuSDK.MenuFlags
	const Node: typeof MenuSDK.Node
	const Toggle: typeof MenuSDK.Toggle
	const Slider: typeof MenuSDK.Slider
	const Dropdown: typeof MenuSDK.Dropdown
	const MultiSelect: typeof MenuSDK.MultiSelect
	const KeyBind: typeof MenuSDK.Keybind
	const Button: typeof MenuSDK.Button
	const ColorPicker: typeof MenuSDK.ColorPicker
	const TextInput: typeof MenuSDK.TextInput
	const ImageSelector: typeof MenuSDK.ImageSelector
	/** Legacy alias: the array selector folded into {@link ImageSelector}. */
	const ImageSelectorArray: typeof MenuSDK.ImageSelector
	/** Legacy alias: the dynamic selector folded into {@link ImageSelector}. */
	const DynamicImageSelector: typeof MenuSDK.ImageSelector
	const ShortDescription: typeof MenuSDK.ShortDescription
	/**
	 * {@link MenuSDK.Localization}: the menu's strings in each language. Rows show their names and
	 * tooltips through it, so a script translates its rows with `AddLocalizationUnit`.
	 */
	const Localization: MenuSDK.CLocalization
	/**
	 * {@link MenuSDK.MenuManager}: whether the menu window is open, the config, and `Batch` for many
	 * changes at once.
	 */
	const MenuManager: MenuSDK.CMenuManager
	/** {@link MenuSDK.Theme}: the colors, glow and metrics the menu paints with, read and set live. */
	const Theme: MenuSDK.CTheme
	/** {@link MenuSDK.ThemePresets}: the built-in themes, in the order the gallery shows them. */
	const ThemePresets: readonly MenuSDK.IThemePreset[]
	/** {@link MenuSDK.DefaultSeeds}: the seeds of the built-in "Default" theme. */
	const DefaultSeeds: MenuSDK.IThemeSeeds
	/** {@link MenuSDK.PaletteGroups}: the groups of color rows on the theme's Colors page, in order. */
	const PaletteGroups: MenuSDK.IPaletteGroup[]
	/** {@link MenuSDK.PaletteTokenNames}: the label of each palette token's row on the Colors page. */
	const PaletteTokenNames: Record<MenuSDK.PaletteColorToken, string>
	/** {@link MenuSDK.BuildPalette}: the palette `seeds` make. */
	const BuildPalette: typeof MenuSDK.BuildPalette
	/** {@link MenuSDK.cssColor}: `color` as `#rrggbb`, with `aa` added when its alpha is below 255. */
	const cssColor: typeof MenuSDK.cssColor
	/**
	 * {@link MenuSDK.parseHex}: the red, green, blue and alpha of `#rrggbb` or `#rrggbbaa`, each 0 to
	 * 255, the alpha 255 when the string has none. The `#` may be left out; `#rgb` is not understood.
	 */
	const parseHex: typeof MenuSDK.parseHex
	/** {@link MenuSDK.MenuIcons}: the icons the menu ships, by name, as paths an `IconPath` takes. */
	const Icons: {
		readonly Activity: "menu/ui/activity.svg"
		readonly Anchor: "menu/ui/anchor.svg"
		readonly Animation: "menu/ui/animation.svg"
		readonly AppWindow: "menu/ui/app-window.svg"
		readonly ArrowLeft: "menu/ui/arrow-left.svg"
		readonly ArrowRight: "menu/ui/arrow-right.svg"
		readonly ArrowUpDown: "menu/ui/arrow-up-down.svg"
		readonly ArrowUpFromLine: "menu/ui/arrow-up-from-line.svg"
		readonly BackdropLayers: "menu/ui/backdrop-layers.svg"
		readonly BackdropSoft: "menu/ui/backdrop-soft.svg"
		readonly BadgePlus: "menu/ui/badge-plus.svg"
		readonly Ban: "menu/ui/ban.svg"
		readonly Baseline: "menu/ui/baseline.svg"
		readonly Blur: "menu/ui/blur.svg"
		readonly Bomb: "menu/ui/bomb.svg"
		readonly BubbleLines: "menu/ui/bubble-lines.svg"
		readonly ButtonEdge: "menu/ui/button-edge.svg"
		readonly CardEdge: "menu/ui/card-edge.svg"
		readonly CardLines: "menu/ui/card-lines.svg"
		readonly CardTitle: "menu/ui/card-title.svg"
		readonly Check: "menu/ui/check.svg"
		readonly Checkerboard: "menu/ui/checkerboard.svg"
		readonly ChevronDown: "menu/ui/chevron-down.svg"
		readonly ChevronRight: "menu/ui/chevron-right.svg"
		readonly ChevronUp: "menu/ui/chevron-up.svg"
		readonly ChevronsLeft: "menu/ui/chevrons-left.svg"
		readonly ChevronsRight: "menu/ui/chevrons-right.svg"
		readonly ChevronsUpDown: "menu/ui/chevrons-up-down.svg"
		readonly ChipActive: "menu/ui/chip-active.svg"
		readonly CircleAlert: "menu/ui/circle-alert.svg"
		readonly CircleCheck: "menu/ui/circle-check.svg"
		readonly CirclePause: "menu/ui/circle-pause.svg"
		readonly CircleX: "menu/ui/circle-x.svg"
		readonly Clock: "menu/ui/clock.svg"
		readonly ClockSeconds: "menu/ui/clock-seconds.svg"
		readonly CloudFog: "menu/ui/cloud-fog.svg"
		readonly CloudSun: "menu/ui/cloud-sun.svg"
		readonly Coins: "menu/ui/coins.svg"
		readonly Columns3: "menu/ui/columns-3.svg"
		readonly ControlLabel: "menu/ui/control-label.svg"
		readonly DividerV: "menu/ui/divider-v.svg"
		readonly DotNew: "menu/ui/dot-new.svg"
		readonly DoubleContour: "menu/ui/double-contour.svg"
		readonly Eraser: "menu/ui/eraser.svg"
		readonly Expand: "menu/ui/expand.svg"
		readonly EyeOff: "menu/ui/eye-off.svg"
		readonly Files: "menu/ui/files.svg"
		readonly Gift: "menu/ui/gift.svg"
		readonly GlassEdge: "menu/ui/glass-edge.svg"
		readonly Globe: "menu/ui/globe.svg"
		readonly GlobeSolid: "menu/ui/globe-solid.svg"
		readonly GridPick: "menu/ui/grid-pick.svg"
		readonly HeadingRule: "menu/ui/heading-rule.svg"
		readonly Heart: "menu/ui/heart.svg"
		readonly HeartFilled: "menu/ui/heart-filled.svg"
		readonly HighlightTop: "menu/ui/highlight-top.svg"
		readonly History: "menu/ui/history.svg"
		readonly Hourglass: "menu/ui/hourglass.svg"
		readonly HoverArrow: "menu/ui/hover-arrow.svg"
		readonly ImageOff: "menu/ui/image-off.svg"
		readonly Info: "menu/ui/info.svg"
		readonly InputDash: "menu/ui/input-dash.svg"
		readonly InputFocus: "menu/ui/input-focus.svg"
		readonly ItemList: "menu/ui/item-list.svg"
		readonly Keyboard: "menu/ui/keyboard.svg"
		readonly Knob: "menu/ui/knob.svg"
		readonly LetterBold: "menu/ui/letter-bold.svg"
		readonly LevelBars: "menu/ui/level-bars.svg"
		readonly Lighting: "menu/ui/lighting.svg"
		readonly Link2: "menu/ui/link-2.svg"
		readonly ListBullet: "menu/ui/list-bullet.svg"
		readonly ListFilter: "menu/ui/list-filter.svg"
		readonly ListSplit: "menu/ui/list-split.svg"
		readonly LockArea: "menu/ui/lock-area.svg"
		readonly LockKeyhole: "menu/ui/lock-keyhole.svg"
		readonly LockKeyholeOpen: "menu/ui/lock-keyhole-open.svg"
		readonly Logo: "menu/ui/logo-mark.svg"
		readonly Maximize2: "menu/ui/maximize-2.svg"
		readonly MenuOpen: "menu/ui/menu-open.svg"
		readonly Minimize2: "menu/ui/minimize-2.svg"
		readonly Monitor: "menu/ui/monitor.svg"
		readonly MonitorPlay: "menu/ui/monitor-play.svg"
		readonly Move: "menu/ui/move.svg"
		readonly Music: "menu/ui/music.svg"
		readonly NavHover: "menu/ui/nav-hover.svg"
		readonly NavRowEdge: "menu/ui/nav-row-edge.svg"
		readonly PaintRoller: "menu/ui/paint-roller.svg"
		readonly Palette: "menu/ui/palette.svg"
		readonly PanelLeft: "menu/ui/panel-left.svg"
		readonly PanelTop: "menu/ui/panel-top.svg"
		readonly Paragraph: "menu/ui/paragraph.svg"
		readonly Pencil: "menu/ui/pencil.svg"
		readonly Pin: "menu/ui/pin.svg"
		readonly PillDash: "menu/ui/pill-dash.svg"
		readonly PillOutline: "menu/ui/pill-outline.svg"
		readonly Pause: "menu/ui/pause.svg"
		readonly Pipette: "menu/ui/pipette.svg"
		readonly PlateRaised: "menu/ui/plate-raised.svg"
		readonly Play: "menu/ui/play.svg"
		readonly PlateRing: "menu/ui/plate-ring.svg"
		readonly PopoverFrost: "menu/ui/popover-frost.svg"
		readonly Power: "menu/ui/power.svg"
		readonly PowerOff: "menu/ui/power-off.svg"
		readonly Puzzle: "menu/ui/puzzle.svg"
		readonly Radius: "menu/ui/radius.svg"
		readonly RefreshCw: "menu/ui/refresh-cw.svg"
		readonly RotateCcw: "menu/ui/rotate-ccw.svg"
		readonly RowFill: "menu/ui/row-fill.svg"
		readonly Rows3: "menu/ui/rows-3.svg"
		readonly Scan: "menu/ui/scan.svg"
		readonly Scrollbar: "menu/ui/scrollbar.svg"
		readonly ScrollbarHover: "menu/ui/scrollbar-hover.svg"
		readonly Search: "menu/ui/search.svg"
		readonly SearchSolid: "menu/ui/search-solid.svg"
		readonly Settings: "menu/ui/settings.svg"
		readonly Settings2: "menu/ui/settings-2.svg"
		readonly SettingsSolid: "menu/ui/settings-solid.svg"
		readonly ShieldCheck: "menu/ui/shield-check.svg"
		readonly SliderRail: "menu/ui/slider-rail.svg"
		readonly SmileSticker: "menu/ui/smile-sticker.svg"
		readonly Sparkles: "menu/ui/sparkles.svg"
		readonly SkipBack: "menu/ui/skip-back.svg"
		readonly SkipForward: "menu/ui/skip-forward.svg"
		readonly SquareStack: "menu/ui/square-stack.svg"
		readonly StarBadge: "menu/ui/star-badge.svg"
		readonly StarCharm: "menu/ui/star-charm.svg"
		readonly Stripes: "menu/ui/stripes.svg"
		readonly TabOpen: "menu/ui/tab-open.svg"
		readonly TextDots: "menu/ui/text-dots.svg"
		readonly TextFade: "menu/ui/text-fade.svg"
		readonly TextSize: "menu/ui/text-size.svg"
		readonly Texture: "menu/ui/texture.svg"
		readonly Timer: "menu/ui/timer.svg"
		readonly ToggleLeft: "menu/ui/toggle-left.svg"
		readonly Type: "menu/ui/type.svg"
		readonly Undo2: "menu/ui/undo-2.svg"
		readonly Volume: "menu/ui/volume.svg"
		readonly VolumeLow: "menu/ui/volume-low.svg"
		readonly VolumeOff: "menu/ui/volume-off.svg"
		readonly X: "menu/ui/x.svg"
		readonly Zap: "menu/ui/zap.svg"
		readonly IconAlert: "menu/icons/alert.svg"
		readonly IconAsterisk: "menu/icons/asterisk.svg"
		readonly IconCamera: "menu/icons/camera.svg"
		readonly IconChanger: "menu/icons/changer.svg"
		readonly IconCheck: "menu/icons/check.svg"
		readonly IconCloudConfig: "menu/icons/cloud-config.svg"
		readonly IconColorPickerPaintPalette: "menu/icons/color_picker_paint_palette.svg"
		readonly IconCreeps: "menu/icons/creeps.svg"
		readonly IconDebugger: "menu/icons/debugger.svg"
		readonly IconDocument1: "menu/icons/document1.svg"
		readonly IconDodger: "menu/icons/dodger.svg"
		readonly IconExploits: "menu/icons/exploits.svg"
		readonly IconEye: "menu/icons/eye.svg"
		readonly IconEyeTrueSight: "menu/icons/eye_true_sight.svg"
		readonly IconEyeVbe: "menu/icons/eye_vbe.svg"
		readonly IconGlobe: "menu/icons/globe.svg"
		readonly IconHome: "menu/icons/home.svg"
		readonly IconInfo: "menu/icons/info.svg"
		readonly IconJuggernaut: "menu/icons/juggernaut.svg"
		readonly IconLang: "menu/icons/lang.svg"
		readonly IconMisc: "menu/icons/misc.svg"
		readonly IconMusic: "menu/icons/music.svg"
		readonly IconNotification: "menu/icons/notification.svg"
		readonly IconReload: "menu/icons/reload.svg"
		readonly IconSearch: "menu/icons/search.svg"
		readonly IconSettings: "menu/icons/settings.svg"
		readonly IconTools: "menu/icons/tools.svg"
	}
	/**
	 * The tab `name`, made by the first call; a later call with that name returns the same tab, which
	 * takes `iconPath` only if it has no icon yet. The SDK sets the icon and place of the tabs it
	 * knows, such as `"Visual"` and `"Utility"`, over what is passed.
	 * @param iconRound Corner radius of the icon in dp; -1 leaves the corners to the menu.
	 */
	function AddEntry(name: string, iconPath?: string, tooltip?: string, iconRound?: number, priority?: number): MenuSDK.Node
	/**
	 * The node at the end of a path of names, such as `["Visual", "Maphack"]` for the Maphack page of
	 * the Visual tab. Each step is found or made as {@link AddEntry} does, with `iconPaths` at the
	 * same index as its `iconPath`. An empty `names` gives the menu's root, {@link MenuSDK.Menu}.
	 */
	function AddEntryDeep(names: string[], iconPaths?: string[]): MenuSDK.Node
}
