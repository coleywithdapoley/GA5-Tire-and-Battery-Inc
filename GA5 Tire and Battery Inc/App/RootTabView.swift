//
//  RootTabView.swift
//  GA5 Tire and Battery Inc
//
//  Main app shell: TabView + four primary sections.
//

import SwiftUI

struct RootTabView: View {
    @StateObject private var tabRouter = AppTabRouter()

    var body: some View {
        TabView(selection: $tabRouter.selectedTab) {
            ForEach(AppTab.allCases, id: \.self) { tab in
                TabRootContainer {
                    tab.rootContent(selectTab: tabRouter.select)
                }
                .tabItem {
                    Label(tab.title, systemImage: tab.systemImage)
                }
                .tag(tab)
            }
        }
        .tint(Color.accent)
        .environmentObject(tabRouter)
    }
}

#Preview {
    RootTabView()
        .previewAppShell()
}
