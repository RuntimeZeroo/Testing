Feature: Page URLs

  Scenario Outline: Pages should open the correct URL
    When I open "<page>" page
    Then Page URL should contain "<path>"

    Examples:
      | page      | path       |
      | Dashboard | /dashboard |
      | Doctors   | /doctors   |
