# adj[u] lists the neighbours of vertex u.
def critical_links(adj):
    links = []
    for u in range(len(adj)):
        for v in adj[u]:
            # only a vertex with one link looks easy to cut off
            if u < v and (len(adj[u]) == 1 or len(adj[v]) == 1):
                links.append((u, v))
    return links
