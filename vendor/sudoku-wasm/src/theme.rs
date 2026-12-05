//! Color themes for the WASM Sudoku UI

use serde::{Deserialize, Serialize};

/// RGB color
#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
pub struct Color {
    pub r: u8,
    pub g: u8,
    pub b: u8,
}

impl Color {
    pub const fn new(r: u8, g: u8, b: u8) -> Self {
        Self { r, g, b }
    }

    pub fn as_css(&self) -> String {
        format!("rgb({}, {}, {})", self.r, self.g, self.b)
    }

    pub fn as_css_alpha(&self, alpha: f64) -> String {
        format!("rgba({}, {}, {}, {})", self.r, self.g, self.b, alpha)
    }
}

/// Color theme for the game
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Theme {
    /// Background color
    pub background: Color,
    /// Grid lines color
    pub grid_lines: Color,
    /// Box border color (thicker lines)
    pub box_border: Color,
    /// Cell background
    pub cell_bg: Color,
    /// Highlighted cell background
    pub highlight_bg: Color,
    /// Cursor cell background
    pub cursor_bg: Color,
    /// Same value highlight
    pub same_value_bg: Color,
    /// Given number color
    pub given_text: Color,
    /// Player-entered number color
    pub player_text: Color,
    /// Candidate (note) color
    pub candidate_text: Color,
    /// Error/conflict color
    pub error_text: Color,
    /// Completed number indicator
    pub completed_bg: Color,
    /// Info panel text
    pub info_text: Color,
    /// Message text
    pub message_text: Color,
    /// Win screen color
    pub win_color: Color,
    /// Lose screen color
    pub lose_color: Color,
    // Hint visualization colors
    /// Generic involved cell background
    pub hint_involved_bg: Color,
    /// Target cell (placement/elimination) background
    pub hint_target_bg: Color,
    /// AIC ON-polarity cell
    pub hint_chain_on: Color,
    /// AIC OFF-polarity cell
    pub hint_chain_off: Color,
    /// Fish base sector cell
    pub hint_fish_base: Color,
    /// Fish cover sector cell
    pub hint_fish_cover: Color,
    /// Fish fin cells
    pub hint_fish_fin: Color,
    /// UR floor (bivalue cells)
    pub hint_ur_floor: Color,
    /// UR roof (extra candidate cells)
    pub hint_ur_roof: Color,
    /// ALS group cell
    pub hint_als_group: Color,
    /// Hint panel background
    pub hint_panel_bg: Color,
    /// Technique name text color
    pub hint_technique_text: Color,
    /// Explanation body text color
    pub hint_explain_text: Color,
}

impl Theme {
    /// Dark theme (default)
    pub fn dark() -> Self {
        Self {
            background: Color::new(21, 29, 48),
            grid_lines: Color::new(81, 97, 122),
            box_border: Color::new(147, 164, 188),
            cell_bg: Color::new(32, 42, 62),
            highlight_bg: Color::new(43, 56, 81),
            cursor_bg: Color::new(58, 78, 130),
            same_value_bg: Color::new(52, 68, 96),
            given_text: Color::new(245, 242, 231),
            player_text: Color::new(176, 214, 255),
            candidate_text: Color::new(194, 204, 224),
            error_text: Color::new(255, 100, 100),
            completed_bg: Color::new(53, 73, 48),
            info_text: Color::new(194, 204, 224),
            message_text: Color::new(221, 239, 158),
            win_color: Color::new(221, 239, 158),
            lose_color: Color::new(255, 100, 100),
            hint_involved_bg: Color::new(60, 70, 50),
            hint_target_bg: Color::new(73, 93, 48),
            hint_chain_on: Color::new(50, 120, 80),
            hint_chain_off: Color::new(130, 50, 50),
            hint_fish_base: Color::new(40, 80, 120),
            hint_fish_cover: Color::new(120, 80, 40),
            hint_fish_fin: Color::new(120, 100, 40),
            hint_ur_floor: Color::new(50, 80, 120),
            hint_ur_roof: Color::new(120, 50, 90),
            hint_als_group: Color::new(80, 60, 120),
            hint_panel_bg: Color::new(32, 42, 62),
            hint_technique_text: Color::new(100, 220, 140),
            hint_explain_text: Color::new(200, 200, 200),
        }
    }

    /// Light theme — same paper, ink and selection colors as the browser host.
    pub fn light() -> Self {
        Self {
            background: Color::new(248, 246, 238), // --paper
            grid_lines: Color::new(187, 196, 210),
            box_border: Color::new(101, 116, 147),
            cell_bg: Color::new(255, 253, 248),
            highlight_bg: Color::new(225, 232, 250),
            cursor_bg: Color::new(173, 190, 244),
            same_value_bg: Color::new(209, 219, 246),
            given_text: Color::new(28, 41, 71),    // --ink
            player_text: Color::new(38, 78, 161), // --accent2
            candidate_text: Color::new(72, 85, 114),
            error_text: Color::new(173, 42, 43),
            completed_bg: Color::new(221, 239, 158),
            info_text: Color::new(72, 85, 114), // --muted
            message_text: Color::new(105, 72, 24),
            win_color: Color::new(59, 106, 55),
            lose_color: Color::new(173, 42, 43),
            hint_involved_bg: Color::new(220, 230, 200),
            hint_target_bg: Color::new(221, 239, 158),
            hint_chain_on: Color::new(200, 240, 210),
            hint_chain_off: Color::new(255, 210, 210),
            hint_fish_base: Color::new(200, 220, 245),
            hint_fish_cover: Color::new(255, 230, 200),
            hint_fish_fin: Color::new(255, 240, 200),
            hint_ur_floor: Color::new(200, 220, 250),
            hint_ur_roof: Color::new(245, 210, 230),
            hint_als_group: Color::new(225, 215, 245),
            hint_panel_bg: Color::new(233, 237, 242),
            hint_technique_text: Color::new(20, 120, 60),
            hint_explain_text: Color::new(40, 40, 40),
        }
    }

    /// High contrast theme
    pub fn high_contrast() -> Self {
        Self {
            background: Color::new(0, 0, 0),
            grid_lines: Color::new(100, 100, 100),
            box_border: Color::new(255, 255, 255),
            cell_bg: Color::new(0, 0, 0),
            highlight_bg: Color::new(40, 40, 60),
            cursor_bg: Color::new(0, 80, 160),
            same_value_bg: Color::new(60, 60, 0),
            given_text: Color::new(255, 255, 255),
            player_text: Color::new(0, 255, 255),
            candidate_text: Color::new(150, 150, 150),
            error_text: Color::new(255, 0, 0),
            completed_bg: Color::new(0, 100, 0),
            info_text: Color::new(200, 200, 200),
            message_text: Color::new(255, 255, 0),
            win_color: Color::new(0, 255, 0),
            lose_color: Color::new(255, 0, 0),
            hint_involved_bg: Color::new(60, 80, 40),
            hint_target_bg: Color::new(140, 80, 0),
            hint_chain_on: Color::new(0, 160, 80),
            hint_chain_off: Color::new(180, 0, 0),
            hint_fish_base: Color::new(0, 80, 200),
            hint_fish_cover: Color::new(200, 120, 0),
            hint_fish_fin: Color::new(200, 160, 0),
            hint_ur_floor: Color::new(0, 100, 200),
            hint_ur_roof: Color::new(200, 0, 120),
            hint_als_group: Color::new(120, 60, 200),
            hint_panel_bg: Color::new(0, 20, 0),
            hint_technique_text: Color::new(0, 255, 100),
            hint_explain_text: Color::new(255, 255, 255),
        }
    }
}
